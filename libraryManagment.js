class book {
    constructor(title, author, ISBN) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;
        this.availabilityStatus = true;
    }
}
class library {
    constructor(name) {
        this.books = [];
        this.name = name;
    }
    addBook(book) {
        this.books.push(book);
        console.log(`Book "${book.title}" added to the library.`);
    }
    borrowBook(ISBN) {
        const book = this.books.find(b => b.ISBN === ISBN);
        if (book) {
            if (book.availabilityStatus) {
                book.availabilityStatus = false;
                console.log(`You have borrowed "${book.title}".`);
            } else {
                console.log(`Sorry, "${book.title}" is unavailable.`);
            }
        } else {
            console.log(`Book with ISBN ${ISBN} not found.`);
        }
    }
    returnBook(ISBN) {
        const book = this.books.find(b => b.ISBN === ISBN);
        if (book) {
            if (!book.availabilityStatus) {
                book.availabilityStatus = true;
                console.log(`You have returned "${book.title}".`);
            }
            //  else {
            //     console.log(`"${book.title}" was not borrowed.`);
            // }
        } else {
            console.log(`Book with ISBN ${ISBN} not found.`);
        }
    }
}
// Example usage
const myLibrary = new library("My library")
const book1 = new book("1984", "George Orwell", "1234567890");
const book2 = new book("To Kill a Mockingbird", "Harper Lee"," 9876543210");
const book3 = new book("The Great Gatsby", "F. Scott Fitzgerald", "1122334455");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.borrowBook(book3);
myLibrary.returnBook(book3);
myLibrary.borrowBook(book1);


// nsa9si  3la isbn 3la ki ykoun makanch my9rahech expliquation ?