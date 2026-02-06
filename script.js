// LOGIN
function login(){
  let user=document.getElementById("username").value;
  let pass=document.getElementById("password").value;

  if(user==="admin" && pass==="1234"){
    document.getElementById("loginPage").style.display="none";
    document.getElementById("mainPage").style.display="block";
    displayBooks();
  }else{
    alert("Wrong username or password");
  }
}

// STORAGE
let books = JSON.parse(localStorage.getItem("books")) || [];

// ADD BOOK
function addBook(){
  let name=document.getElementById("bookName").value;

  if(name===""){
    alert("Enter book name");
    return;
  }

  books.push({title:name,issued:false,student:"",issueDate:null});
  localStorage.setItem("books",JSON.stringify(books));
  document.getElementById("bookName").value="";
  displayBooks();
}

// DISPLAY
function displayBooks(){
  let list=document.getElementById("bookList");
  list.innerHTML="";

  books.forEach((book,index)=>{
    list.innerHTML+=`
    <li>
      <div>
        <b>${book.title}</b><br>
        ${book.issued ? "Issued to: "+book.student : "Available"}
      </div>
      <div>
        <button onclick="issueBook(${index})">Issue</button>
        <button onclick="returnBook(${index})">Return</button>
        <button onclick="deleteBook(${index})">Delete</button>
      </div>
    </li>`;
  });

  updateDashboard();
}

// DELETE
function deleteBook(index){
  books.splice(index,1);
  localStorage.setItem("books",JSON.stringify(books));
  displayBooks();
}

// ISSUE
function issueBook(index){
  let student=prompt("Enter student name");

  if(student){
    books[index].issued=true;
    books[index].student=student;
    books[index].issueDate=new Date().getTime();
    localStorage.setItem("books",JSON.stringify(books));
    displayBooks();
  }
}

// RETURN + FINE
function returnBook(index){

  if(books[index].issueDate){
    let now=new Date().getTime();
    let diff=now-books[index].issueDate;
    let days=Math.floor(diff/(1000*60*60*24));

    if(days>0){
      let fine=days*5;
      alert("Late return! Fine = ₹"+fine);
    }else{
      alert("Book returned on time");
    }
  }

  books[index].issued=false;
  books[index].student="";
  books[index].issueDate=null;

  localStorage.setItem("books",JSON.stringify(books));
  displayBooks();
}

// SEARCH
function searchBook(){
  let input=document.getElementById("search").value.toLowerCase();
  let li=document.querySelectorAll("li");

  li.forEach(item=>{
    if(item.innerText.toLowerCase().includes(input)){
      item.style.display="flex";
    }else{
      item.style.display="none";
    }
  });
}

// DASHBOARD
function updateDashboard(){
  let total=books.length;
  let issued=books.filter(b=>b.issued).length;
  let available=total-issued;

  document.getElementById("total").innerText=total;
  document.getElementById("issued").innerText=issued;
  document.getElementById("available").innerText=available;
}

// DARK LIGHT MODE
function toggleMode(){
  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    localStorage.setItem("mode","light");
  }else{
    localStorage.setItem("mode","dark");
  }
}

window.onload=function(){
  let mode=localStorage.getItem("mode");
  if(mode==="light"){
    document.body.classList.add("light");
  }
}
