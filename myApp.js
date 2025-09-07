// require('dotenv').config();
// const mongoose = require('mongoose');
// mongoose.connect(process.env.MONGO_URI);
require('dotenv').config();
const mongoose = require('mongoose');
var mg = process.env.MONGO_URI

mongoose.connect(mg, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
const Schema = mongoose.Schema;
const personSchema = new Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});
let Person = mongoose.model("Person", personSchema);


const createAndSavePerson = (done) => {
  var janeFonda = new Person({name: "Jane Fonda", age: 84, favoriteFoods: ["eggs", "fish", "fresh fruit"]});
  janeFonda.save(function(err, data) {
    if (err) return console.error(err);
    done(null, data)
  });
};

var arrayOfPeople = [
  {name:"john" , age: 54 ,favoriteFoods: ["eggs","tamato","potato"]},
  {name:"deo" , age: 54 ,favoriteFoods: ["eggs","tamato","potato"]},
  {name:"lever" , age: 69 ,favoriteFoods: ["eggs","tamato","potato"]}
]
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, function (err, people) {
    if (err) return console.log(err);
    done(null, people);
  });
}

const findPeopleByName = (personName, done) => {
  Person.find({name:personName},function(err,Name) {
    if (err) return console.log(err);
    done(null,Name)
  }
);
};

const findOneByFood = (food, done) => {
  Person.findOne({favoriteFoods:food},function(err,one){
    if(err) return console.log(err);
    done(null ,one);
  })
};

const findPersonById = (personId, done) => {
  Person.findById({_id:personId}, function(err , id){
    if (err) return console.log(err);
    done(null, id);
  })
};

const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';
  Person.findById(personId, (err, person) => {
    if(err) return console.log(err); 
    person.favoriteFoods.push(foodToAdd);
    person.save((err, updatedPerson) => {
      if(err) return console.log(err);
      done(null, updatedPerson)
    })
  })
};
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate({name:personName},{age:ageToSet},{new:true},(err,updateddoc) =>  {
    if(err) return console.log(err);
    done(null ,updateddoc)
  })
};

const removeById = (personId, done) => {
  Person.findByIdAndDelete(personId,function(err , deleteper){
    if (err) return console.log(err);
    done(null,deleteper);
  })
};

const removeManyPeople = (done) => {
  const nameToRemove = "Mary";
  Person.remove({name : nameToRemove},(err,rmname) => {
    if (err) return console.log(err);
    done(null,rmname);
  })
};

const queryChain = (done) => {
  const foodToSearch = "burrito";
  Person.find({favoriteFoods : foodToSearch})
  .sort({ name: 'asc' })
  .limit(2) 
  .select('-age')
  .exec(function(err, docs) {
  if (err) return console.log(err);
    //do something here
    done(null,docs);
});

};

/** **Well Done !!**
/* You completed these challenges, let's go celebrate !
 */

//----- **DO NOT EDIT BELOW THIS LINE** ----------------------------------

exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.createManyPeople = createManyPeople;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;
