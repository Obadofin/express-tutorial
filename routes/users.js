
const express = require('express');

const router = express.Router();

/** 
.get('/path', (req, res) => { //will be used to get users who freshly signed up
    res.send('User New Form');
});
This is what the normal RESTful routes for users would look like, but since we are not doing a full CRUD application, we will only be using the routes that we need for our application. We will be using the following routes:


router.post('/', ...)       // create user
router.get('/', ...)        // get all users
router.get('/:id', ...)     // get one user
router.put('/:id', ...)     // update
router.delete('/:id', ...)  // delete




*/

router.use(logger); //this will use the logger middleware for all routes in this router

router.get('/', (req, res) => { //will be used to get all users
    console.log(req.query.name);
    res.send('User List');
});


router.get('/new', (req, res) => { //will be used to get all users
    res.send('Users/new', { firstName: "Test"});
});


router.post("/", (req, res)=>{
    const isValid = false; //this is just a placeholder, you would replace this with your actual validation logic
    if (isValid) {
        users.push({ firstName: req.body.firstName }); //this is just a placeholder, you would replace this with your actual logic to create a new user and save it to the database
        res.redirect(`/users/${users.length - 1}`); //this will redirect the user to the /users route after they have created a new user, you would replace this with your actual logic to redirect the user to the appropriate page after they have created a new user
    } else {
        console.log("Error");
        res.render("users/new", { firstName: req.body.firstName }); //this is just a placeholder, you would replace this with your actual logic to handle errors when creating a new user
    }
    console.log(req.body.firstName);
    res.send("Hi");
})


router
    .route('/:id') //the ? makes the id optional, so we can use the same route for both getting all users and getting a specific user by their id

    .get( (req, res) => { //will be used to get a specific user by their id
        console.log(req.user); 
        req.params.id; //will give us the id of the user we want to get
        res.send(`Get User With ID ${req.params.id}`); //will send back the id of the user we want to get
        //res.send(`User Get`);
    })


    .put( (req, res) => { //will be used to update a specific user by their id
        req.params.id; //will give us the id of the user we want to update
        res.send(`Update User With ID ${req.params.id}`); //will send back the id of the user we want to update
        //res.send(`User Get`);
    })


    .delete( (req, res) => { //will be used to delete a specific user by their id
        req.params.id; //will give us the id of the user we want to delete
        res.send(`Delete User With ID ${req.params.id}`); //will send back the id of the user we want to delete
    })

const users = [
    { name: 'John Doe' },
    { name: 'Jane Doe' },
    { name: 'Jim Doe' }
];


router.param("id", (req, res, next, id) => { //this is a middleware that will be used to check if the id is valid before we get, update or delete a user
    req.user = users[id];
    next();
});

function logger(req, res, next) {
    console.log(req.originalUrl);
    next();
}

module.exports = router;