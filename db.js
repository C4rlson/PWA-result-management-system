let db;

const request = indexedDB.open("MarksDB", 1);

request.onupgradeneeded = e => {
    db = e.target.result;
    db.createObjectStore("marks", { autoIncrement: true });
};

request.onsuccess = e => {
    db = e.target.result;
};

function saveOffline(data) {
    const tx = db.transaction("marks", "readwrite");
    tx.objectStore("marks").add(data);
}

function getAllMarks(callback) {
    const tx = db.transaction("marks", "readonly");
    const store = tx.objectStore("marks");
    store.getAll().onsuccess = e => callback(e.target.result);
}

function clearMarks() {
    const tx = db.transaction("marks", "readwrite");
    tx.objectStore("marks").clear();
}
