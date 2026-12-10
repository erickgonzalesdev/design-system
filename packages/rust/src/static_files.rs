use axum::body::Body;
use axum::extract::Path;
use axum::http::{header, StatusCode};
use axum::response::{IntoResponse, Response};
use axum::routing::get;
use axum::Router;
use rust_embed::Embed;

#[derive(Embed)]
#[folder = "static/"]
struct Assets;

pub async fn static_handler(Path(path): Path<String>) -> impl IntoResponse {
    static_file(path.trim_start_matches('/'))
}

pub fn static_file(path: &str) -> Response {
    match Assets::get(path) {
        Some(file) => {
            let mime = mime_guess::from_path(path).first_or_octet_stream();
            Response::builder()
                .status(StatusCode::OK)
                .header(header::CONTENT_TYPE, mime.as_ref())
                .body(Body::from(file.data.into_owned()))
                .unwrap()
        }
        None => Response::builder()
            .status(StatusCode::NOT_FOUND)
            .body(Body::from("not found"))
            .unwrap(),
    }
}

pub fn stylesheet_tags(prefix: &str) -> String {
    let prefix = prefix.trim_end_matches('/');
    format!(
        r#"<link rel="stylesheet" href="{prefix}/tokens.css">
<link rel="stylesheet" href="{prefix}/components.css">"#
    )
}

pub fn mount_static() -> Router {
    Router::new().route("/hci/static/{*path}", get(static_handler))
}
