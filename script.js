const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const noteList = document.getElementById("noteList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    noteList.innerHTML = "";
    notes.forEach((note, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = note;
        li.appendChild(span);

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.classList.add("edit");
        editBtn.onclick = () => editNote(index);
        li.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.classList.add("delete");
        deleteBtn.onclick = () => deleteNote(index);
        li.appendChild(deleteBtn);

        noteList.appendChild(li);
    });
}

function addNote() {
    const noteText = noteInput.value.trim();
    if (!noteText) return alert("Lütfen bir not girin!");
    notes.push(noteText);
    saveNotes();
    renderNotes();
    noteInput.value = "";
}

function editNote(index) {
    const newNote = prompt("Notu düzenle:", notes[index]);
    if (newNote !== null && newNote.trim() !== "") {
        notes[index] = newNote.trim();
        saveNotes();
        renderNotes();
    }
}

function deleteNote(index) {
    if (confirm("Bu notu silmek istediğine emin misin?")) {
        notes.splice(index, 1);
        saveNotes();
        renderNotes();
    }
}

addBtn.addEventListener("click", addNote);
noteInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addNote();
});

// İlk render
renderNotes();