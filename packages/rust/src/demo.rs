use axum::extract::{Query, State};
use axum::response::Html;
use axum::routing::{get, post};
use axum::Router;
use parking_lot::Mutex;
use serde::Deserialize;
use std::sync::Arc;

use crate::render::render_demo_strip;
use crate::static_files::static_handler;

#[derive(Debug, Clone)]
pub struct DemoStripModel {
    pub mode: String,
    pub armed: bool,
    pub frames: u32,
    pub modes: Vec<String>,
}

impl Default for DemoStripModel {
    fn default() -> Self {
        Self {
            mode: "EDIT".into(),
            armed: false,
            frames: 0,
            modes: vec!["EDIT".into(), "TRANSPORT".into(), "SCOPE".into()],
        }
    }
}

#[derive(Clone, Default)]
pub struct DemoStripState {
    inner: Arc<Mutex<DemoStripModel>>,
}

impl DemoStripState {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn snapshot(&self) -> DemoStripModel {
        self.inner.lock().clone()
    }

    pub fn set_mode(&self, mode: &str) -> DemoStripModel {
        let mut g = self.inner.lock();
        if g.modes.iter().any(|m| m == mode) {
            g.mode = mode.to_string();
        }
        g.clone()
    }

    pub fn toggle_arm(&self) -> DemoStripModel {
        let mut g = self.inner.lock();
        g.armed = !g.armed;
        g.clone()
    }

    pub fn capture(&self) -> DemoStripModel {
        let mut g = self.inner.lock();
        if g.armed {
            g.frames = g.frames.saturating_add(1);
        }
        g.clone()
    }
}

fn html_strip(m: DemoStripModel) -> Html<String> {
    Html(render_demo_strip(&m.mode, m.armed, m.frames, &m.modes))
}

#[derive(Debug, Deserialize)]
pub struct ModeQuery {
    pub mode: Option<String>,
}

async fn get_demo(State(state): State<DemoStripState>) -> Html<String> {
    html_strip(state.snapshot())
}

async fn post_mode(
    State(state): State<DemoStripState>,
    Query(q): Query<ModeQuery>,
) -> Html<String> {
    html_strip(state.set_mode(&q.mode.unwrap_or_default()))
}

async fn post_arm(State(state): State<DemoStripState>) -> Html<String> {
    html_strip(state.toggle_arm())
}

async fn post_capture(State(state): State<DemoStripState>) -> Html<String> {
    html_strip(state.capture())
}

/// Build the HCI fragment + static CSS router (Go-compatible routes).
pub fn app(state: DemoStripState) -> Router {
    Router::new()
        .route("/hci/static/{*path}", get(static_handler))
        .route("/hci/demo", get(get_demo))
        .route("/hci/demo/mode", post(post_mode))
        .route("/hci/demo/arm", post(post_arm))
        .route("/hci/demo/capture", post(post_capture))
        .with_state(state)
}

/// Alias kept for callers that already have a router to merge.
pub fn mount_demo_strip(router: Router, state: DemoStripState) -> Router {
    router.merge(app(state))
}
