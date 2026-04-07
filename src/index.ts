interface IUser {
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
}

interface iNote {

     id: number,
    title: string,
    content: string,
    userId: number

}


class User{

   private notebooks : NoteBook[]

    constructor(private users: IUser[]){
        this.notebooks = []
    }


    public create(user : Partial <IUser>){
        this.users.push(user as IUser)
    }

    public displayInfo(filter : {id:number}){
         const foundUser =  this.users.find((doc)=> doc.id == filter.id)

         return console.log(foundUser);
         
    }

    
}


class Admin extends User {
    constructor(public admin : IUser[]){
        super(admin)
    }

    public get note(){
        return console.log("only admins manage notes");
        
    }
}

class Note {
    constructor(private note: iNote) {}

    public preview() {
        return this.note.content.substring(0, 20) + "...";
    }

    public getNote() {
        return this.note;
    }
}

class NoteBook {
    private notes: iNote[];

    constructor() {
        this.notes = [];
    }

    public addNote(note: iNote) {
        this.notes.push(note);
        console.log("Note added");
    }

   
    public removeNote(id: number) {
        this.notes = this.notes.filter(note => note.id !== id);
        console.log("Note removed");
    }


    public previewNote(id: number) {
        const found = this.notes.find(note => note.id === id);

        if (!found) {
            console.log("Note not found");
            return;
        }

        const noteObj = new Note(found); // use class here
        console.log(noteObj.preview());
    }
}


class Storage<T> {
    private items: T[] = [];

    
    public addItem(item: T): void {
        this.items.push(item);
    }

   
    public removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

   
    public getAllItems(): T[] {
        return this.items;
    }
}



const user = new User([])
const note = new NoteBook()
const admin = new Admin([])
user.create({id:3,name:"Nagy",email:"nagy@email.com" ,phone:"0155878723" ,password:"135454" , age:25})
user.displayInfo({id:3})
note.addNote({
    id: 1,
    title: "Test",
    content: "This is a very long note content example",
    userId: 3
});
