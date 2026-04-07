"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    users;
    notebooks;
    constructor(users) {
        this.users = users;
        this.notebooks = [];
    }
    create(user) {
        this.users.push(user);
    }
    displayInfo(filter) {
        const foundUser = this.users.find((doc) => doc.id == filter.id);
        return console.log(foundUser);
    }
}
class Admin extends User {
    admin;
    constructor(admin) {
        super(admin);
        this.admin = admin;
    }
    get note() {
        return console.log("only admins manage notes");
    }
}
class Note {
    note;
    constructor(note) {
        this.note = note;
    }
    preview() {
        return this.note.content.substring(0, 20) + "...";
    }
    getNote() {
        return this.note;
    }
}
class NoteBook {
    notes;
    constructor() {
        this.notes = [];
    }
    addNote(note) {
        this.notes.push(note);
        console.log("Note added");
    }
    removeNote(id) {
        this.notes = this.notes.filter(note => note.id !== id);
        console.log("Note removed");
    }
    previewNote(id) {
        const found = this.notes.find(note => note.id === id);
        if (!found) {
            console.log("Note not found");
            return;
        }
        const noteObj = new Note(found); // use class here
        console.log(noteObj.preview());
    }
}
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter(i => i !== item);
    }
    getAllItems() {
        return this.items;
    }
}
const user = new User([]);
const note = new NoteBook();
const admin = new Admin([]);
user.create({ id: 3, name: "Nagy", email: "nagy@email.com", phone: "0155878723", password: "135454", age: 25 });
user.displayInfo({ id: 3 });
note.addNote({
    id: 1,
    title: "Test",
    content: "This is a very long note content example",
    userId: 3
});
//# sourceMappingURL=index.js.map