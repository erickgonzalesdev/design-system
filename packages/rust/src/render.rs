use std::fmt::Write as _;

#[derive(Debug, Clone, Default)]
pub struct HxAttrs {
    pub get: Option<String>,
    pub post: Option<String>,
    pub target: Option<String>,
    pub swap: Option<String>,
    pub trigger: Option<String>,
    pub include: Option<String>,
}

#[derive(Debug, Clone)]
pub struct ButtonModel {
    pub label: String,
    pub href: Option<String>,
    pub variant: String,
    pub size: String,
    pub r#type: String,
    pub disabled: bool,
    pub hx: HxAttrs,
}

impl Default for ButtonModel {
    fn default() -> Self {
        Self {
            label: String::new(),
            href: None,
            variant: "default".into(),
            size: "md".into(),
            r#type: "button".into(),
            disabled: false,
            hx: HxAttrs::default(),
        }
    }
}

#[derive(Debug, Clone)]
pub struct PanelModel {
    pub tag: String,
    pub flush: bool,
    pub body: String,
    pub classes: String,
}

impl Default for PanelModel {
    fn default() -> Self {
        Self {
            tag: "section".into(),
            flush: false,
            body: String::new(),
            classes: String::new(),
        }
    }
}

#[derive(Debug, Clone)]
pub struct LabelModel {
    pub text: String,
    pub tone: String,
    pub uppercase: bool,
    pub classes: String,
}

impl Default for LabelModel {
    fn default() -> Self {
        Self {
            text: String::new(),
            tone: "secondary".into(),
            uppercase: true,
            classes: String::new(),
        }
    }
}

fn hx_attrs(hx: &HxAttrs) -> String {
    let mut out = String::new();
    if let Some(v) = &hx.get {
        let _ = write!(out, r#" hx-get="{v}""#);
    }
    if let Some(v) = &hx.post {
        let _ = write!(out, r#" hx-post="{v}""#);
    }
    if let Some(v) = &hx.target {
        let _ = write!(out, r#" hx-target="{v}""#);
    }
    if let Some(v) = &hx.swap {
        let _ = write!(out, r#" hx-swap="{v}""#);
    }
    if let Some(v) = &hx.trigger {
        let _ = write!(out, r#" hx-trigger="{v}""#);
    }
    if let Some(v) = &hx.include {
        let _ = write!(out, r#" hx-include="{v}""#);
    }
    out
}

fn classes(parts: &[&str]) -> String {
    parts
        .iter()
        .copied()
        .filter(|p| !p.is_empty())
        .collect::<Vec<_>>()
        .join(" ")
}

pub fn render_button(m: &ButtonModel) -> String {
    let size_class = if m.size == "md" {
        String::new()
    } else {
        format!("hci-button--{}", m.size)
    };
    let class = classes(&[
        "hci-button",
        &format!("hci-button--{}", m.variant),
        &size_class,
    ]);
    let hx = hx_attrs(&m.hx);
    if let Some(href) = &m.href {
        format!(r#"<a href="{href}" class="{class}"{hx}>{}</a>"#, m.label)
    } else {
        let disabled = if m.disabled {
            r#" disabled aria-disabled="true""#
        } else {
            ""
        };
        format!(
            r#"<button type="{}" class="{class}"{disabled}{hx}>{}</button>"#,
            m.r#type, m.label
        )
    }
}

pub fn render_panel(m: &PanelModel) -> String {
    let flush = if m.flush { "hci-panel--flush" } else { "" };
    let class = classes(&["hci-panel", flush, &m.classes]);
    format!("<{tag} class=\"{class}\">{}</{tag}>", m.body, tag = m.tag)
}

pub fn render_label(m: &LabelModel) -> String {
    let tone = if m.tone == "secondary" {
        String::new()
    } else {
        format!("hci-label--{}", m.tone)
    };
    let plain = if m.uppercase {
        ""
    } else {
        "hci-label--plain"
    };
    let class = classes(&["hci-label", &tone, plain, &m.classes]);
    format!("<span class=\"{class}\">{}</span>", m.text)
}

pub fn render_demo_strip(mode: &str, armed: bool, frames: u32, modes: &[String]) -> String {
    let mut out = String::new();
    out.push_str(
        r#"<section id="hci-demo-strip" class="hci-panel" style="padding: var(--hci-spacing-5); display: grid; gap: var(--hci-spacing-5);">"#,
    );
    out.push_str(r#"<div style="display: flex; justify-content: space-between; align-items: center;">"#);
    out.push_str(r#"<span class="hci-label">Rust + HTMX</span>"#);
    out.push_str(r#"<span class="hci-label hci-label--muted">Demo strip</span></div>"#);
    out.push_str(
        r#"<div role="tablist" aria-label="Modes" style="display: flex; align-items: center; border: 1px solid var(--hci-color-border-default);">"#,
    );

    for m in modes {
        let selected = m == mode;
        let style = if selected {
            "color: var(--hci-color-accent-default); background: var(--hci-color-accent-soft);"
        } else {
            ""
        };
        let aria = if selected { "true" } else { "false" };
        let _ = write!(
            out,
            r##"<button type="button" class="hci-button hci-button--ghost hci-button--sm" style="{style}" hx-post="/hci/demo/mode?mode={m}" hx-target="#hci-demo-strip" hx-swap="outerHTML" role="tab" aria-selected="{aria}">{m}</button>"##,
            style = style,
            m = m,
            aria = aria
        );
    }

    let _ = write!(
        out,
        r#"<span class="hci-mono" style="margin-left: auto; padding: 0 var(--hci-spacing-4); color: var(--hci-color-foreground-muted); font-size: var(--hci-fontSize-2xs);">MODE · {mode}</span></div>"#,
        mode = mode
    );

    let arm_label = if armed { "Disarm" } else { "Arm" };
    let arm_class = if armed {
        "hci-button hci-button--sm hci-button--accent"
    } else {
        "hci-button hci-button--sm"
    };
    let status_class = if armed {
        "hci-label hci-label--accent"
    } else {
        "hci-label hci-label--muted"
    };
    let status = if armed { "Armed" } else { "Safe" };
    let capture_disabled = if armed {
        ""
    } else {
        r#" disabled aria-disabled="true""#
    };

    out.push_str(r#"<div style="display: flex; flex-wrap: wrap; gap: var(--hci-spacing-3); align-items: center;">"#);
    let _ = write!(
        out,
        r##"<button type="button" class="{arm_class}" hx-post="/hci/demo/arm" hx-target="#hci-demo-strip" hx-swap="outerHTML">{arm_label}</button>"##,
        arm_class = arm_class,
        arm_label = arm_label
    );
    let _ = write!(
        out,
        r##"<button type="button" class="hci-button hci-button--accent hci-button--sm"{capture_disabled} hx-post="/hci/demo/capture" hx-target="#hci-demo-strip" hx-swap="outerHTML">Capture</button>"##,
        capture_disabled = capture_disabled
    );
    let _ = write!(
        out,
        r#"<span class="{status_class}">{status}</span>"#,
        status_class = status_class,
        status = status
    );
    let _ = write!(
        out,
        r#"<span class="hci-mono" style="font-size: var(--hci-fontSize-2xs); color: var(--hci-color-foreground-muted);">FRAMES {frames:03}</span></div></section>"#,
        frames = frames
    );

    out
}

pub fn render_layout(title: &str, styles: &str, body: &str) -> String {
    let mut out = String::new();
    out.push_str("<!doctype html><html lang=\"en\"><head>");
    out.push_str("<meta charset=\"utf-8\" /><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />");
    let _ = write!(out, "<title>{title}</title>{styles}", title = title, styles = styles);
    out.push_str("<script src=\"https://unpkg.com/htmx.org@2.0.4\"></script>");
    out.push_str("<style>html,body{margin:0;background:#000;color:var(--hci-color-foreground-primary);font-family:var(--hci-font-sans)}</style>");
    out.push_str("</head><body>");
    out.push_str(body);
    out.push_str("</body></html>");
    out
}
