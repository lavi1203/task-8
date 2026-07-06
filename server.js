const http=require('http');
// // //create server
// // const server = http.createServer((req, res) => {
// //     //set response header
// //     res.writeHead(404,{'content-type':'text/plain'});
// //     //set response
// //     res.end('Hello EVERYONE! welcome to node js module');
// //     console.log(req.headers);
// //     res.end("done");
// //     if(req.url=="/"){
// //         res.end("Home");
// //     }
// //     // else if(req.url=="/about"){
// //     //     res.end("about");
// //     // }
// //     // else if(req.url=="/contact"){
// //     //     res.end("contact");
// //     // }
// //     // else{
// //     //             res.writeHead(404, {'Content-Type': 'text/plain'});

// //     //     res.end("404 page not found")
// //     // }
// //     //   res.writeHead(200,{'content-type':'text/html'});
// //     //   res.end("<h1>hello we are learning nodejs</h1>")
// //      res.setHeader("Content-Type", "application/json");
// //     res.end(JSON.stringify({
// //         "name": "lavi",
// //         "course": "wdr"
// //     }));
// // }); 
// const server=http.createServer((req,res)=>{
//      if(req.url=="/"){
//         res.end("WELCOME");
//     }
//        else if (req.url === "/students") {
//         res.setHeader("Content-Type", "application/json");
//         res.end(JSON.stringify([
//             { "name": "lavi" },
//             { "name": "arti" }
//         ]));
//     } 
//       else if (req.url === "/trainer") {
//         res.setHeader("Content-Type", "text/plain");
//         res.end("trainers name: aisha");
//     } 
//      else{
//         res.writeHead(404, {'Content-Type': 'text/plain'})
//         res.end("404 page not found")
//     }
// })
// server.listen(3000, 'localhost', () => {
//     console.log('Server running at http://localhost:3000/');
// });
const server=http.createServer((req,res)=>{
     if(req.url=="/"){
        res.end("Welcome to the Library Management System");
    }
       else if (req.url === "/books") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify([
              {
    "id": 1,
    "title": "Atomic Habits",
    "author": "James Clear"
  },
  {
    "id": 2,
    "title": "Clean Code",
    "author": "Robert C. Martin"
  }
        ]));
    } 
      else if (req.url === "/librarian") {
        res.setHeader("Content-Type", "text/plain");
        res.end("Librarian: Mr. Sharma");
    } 
     else if (req.url === "/contact") {
        res.setHeader("Content-Type", "text/plain");
        res.end("Email: library@example.com\nPhone: +91-9876543210");}
     else{
        res.writeHead(404, {'Content-Type': 'text/plain'})
        res.end("404 page not found")
    }
})
server.listen(3000, 'localhost', () => {
    console.log('Server running at http://localhost:3000/');
});