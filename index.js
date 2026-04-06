const express = require('express');
const mongoose = require('mongoose'); 

const app = express()


app.use(express.static('public'));

app.use(express.urlencoded({ extended: true })); //this will allow us to parse the body of the request and get the data from it, we need this to be able to get the data from the form that we will be using to create a new user. The extended option allows us to parse nested objects, which is useful for our user model since it has a nested object for the address. If we set it to false, we would not be able to parse nested objects and we would only be able to parse flat objects.

app.use(express.json()); //this will allow us to parse JSON data from the body of the request, we need this to be able to get the data from the request when we are creating a new user and sending the data in JSON format. This is useful for APIs and for when we want to send data in JSON format instead of using a form.

        
app.listen(5321, () => {
    console.log('Server is running on port 5321');
});

app.set('view engine', 'ejs');

//app.use(logger); //best used at the top of the code or before any requests

app.get('/', logger, logger, logger, logger, (req, res) => {
    //res.send('I Am The Greatest'); //learn http status codes
    res.render('index', { text: 'I ❤️ Cocaine' });
    //res.download('index.ejs'); //download a file from the server
});



const userRouter = require('./routes/users');


//const postRouter = require('./routes/posts'); //if you had posts, you would import the post router here



app.use('/users', userRouter);

//app.use('/posts', postRouter); //if you had posts

function logger(req, res, next) {
    console.log(req.originalUrl);
    next();
}

mongoose.connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log('Connected!'));