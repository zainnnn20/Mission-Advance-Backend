const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const config= require('./config');
const routes = require('./routes');

const app = express ();

app.use(express.json());
app.use(express.urlencoded({extended: true }));
app.use(helmet());
app.use(morgan('tiny'));
app.use('/api', routes);

app.listen(config.port, () => {
console.log(`EduCourse API starting on http://localhost:${config.port}`);
});