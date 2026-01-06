const API = "https://YOUR-RENDER-URL.onrender.com/save";

window.addEventListener("online", syncData);

function syncData() {
    getAllMarks(marks => {
        marks.forEach(m => {
            fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(m)
            });
        });
        clearMarks();
    });
}
