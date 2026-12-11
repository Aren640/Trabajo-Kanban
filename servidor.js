let express = require('express');
let path = require('path');
let app = express();

app.get('/', function(req, res) {
  res.redirect('/login.html');
});

app.use(express.static(path.join(__dirname, 'paginas')));

app.listen(3000, '127.0.0.1', function() {
  console.log('Tandem: http://localhost:3000');
});
