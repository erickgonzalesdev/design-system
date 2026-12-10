//! HCI design system — Rust HTML partials + HTMX demo handlers.
//!
//! Pure black surfaces, radius 0, Geist-first. Same fragment routes as the Go package
//! so Laravel bridges can swap backends.

mod demo;
mod render;
mod static_files;

pub use demo::{app, mount_demo_strip, DemoStripModel, DemoStripState};
pub use render::{
    render_button, render_demo_strip, render_label, render_layout, render_panel, ButtonModel,
    HxAttrs, LabelModel, PanelModel,
};
pub use static_files::{mount_static, static_file, stylesheet_tags};

use axum::Router;

/// Mount CSS static files + HTMX demo strip (compatible with the Go API).
pub fn mount(router: Router, state: DemoStripState) -> Router {
    router.merge(app(state))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn button_and_strip_render() {
        let btn = render_button(&ButtonModel {
            label: "Capture".into(),
            variant: "accent".into(),
            size: "sm".into(),
            hx: HxAttrs {
                post: Some("/capture".into()),
                target: Some("#panel".into()),
                swap: Some("outerHTML".into()),
                ..Default::default()
            },
            ..Default::default()
        });
        assert!(btn.contains("hci-button--accent"));
        assert!(btn.contains("hx-post=\"/capture\""));

        let strip = render_demo_strip(
            "EDIT",
            true,
            7,
            &["EDIT".into(), "TRANSPORT".into(), "SCOPE".into()],
        );
        assert!(strip.contains("Disarm"));
        assert!(strip.contains("FRAMES 007"));
        assert!(strip.contains("Rust + HTMX"));
    }
}
