use axum::response::Html;
use axum::routing::get;
use hci::{app, render_demo_strip, render_layout, DemoStripState};

#[tokio::main]
async fn main() {
    let state = DemoStripState::new();
    let page_state = state.clone();

    let app = app(state).route(
        "/",
        get(move || {
            let state = page_state.clone();
            async move {
                let snap = state.snapshot();
                let body = render_demo_strip(&snap.mode, snap.armed, snap.frames, &snap.modes);
                let styles = r#"<link rel="stylesheet" href="/hci/static/tokens.css">
<link rel="stylesheet" href="/hci/static/components.css">"#;
                Html(render_layout("HCI · Rust + HTMX", styles, &body))
            }
        }),
    );

    let listener = tokio::net::TcpListener::bind("127.0.0.1:8081")
        .await
        .expect("bind 8081");
    println!("HCI Rust+HTMX example on http://127.0.0.1:8081");
    axum::serve(listener, app).await.expect("serve");
}
