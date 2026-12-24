#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    // the opener plugin sends source links to the normal browser
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("Chronos Atlas could not start");
}
