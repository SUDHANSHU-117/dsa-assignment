// Boot the entire website
function startWebsite() {
    // initTailwind()   ← optional
    renderPrograms()
    console.log('%c✅ DS Lab website ready! All 13 C programs are fully functional.', 'color:#00ff9d; font-size:13px')
}

// Start everything
window.onload = startWebsite