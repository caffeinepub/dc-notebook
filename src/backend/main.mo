import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type Note = {
    id : Nat;
    title : Text;
    body : Text;
    createdAt : Int;
  };

  module Note {
    public func compareByCreatedAt(note1 : Note, note2 : Note) : Order.Order {
      Int.compare(note1.createdAt, note2.createdAt);
    };
  };

  stable var notes : [Note] = [];
  var nextId = 0;

  public shared ({ caller }) func addNote(title : Text, body : Text) : async () {
    if (notes.size() >= 10) { Runtime.trap("Maximum number of notes reached.") };
    let newNote = {
      id = nextId;
      title;
      body;
      createdAt = Time.now();
    };
    notes := notes.concat([newNote]);
    nextId += 1;
  };

  public shared ({ caller }) func updateNote(id : Nat, newTitle : Text, newBody : Text) : async () {
    let filteredNotes = notes.filter(
      func(note) {
        note.id != id;
      }
    );
    if (filteredNotes.size() == notes.size()) {
      Runtime.trap("Note does not exist");
    };
    let newNote = {
      id;
      title = newTitle;
      body = newBody;
      createdAt = Time.now();
    };
    notes := filteredNotes.concat([newNote]);
  };

  public shared ({ caller }) func deleteNote(id : Nat) : async () {
    let filteredNotes = notes.filter(
      func(note) {
        note.id != id;
      }
    );
    if (filteredNotes.size() == notes.size()) {
      Runtime.trap("Note does not exist");
    };
    notes := filteredNotes;
  };

  public query ({ caller }) func getAllNotes() : async [Note] {
    notes.sort(Note.compareByCreatedAt);
  };
};
