// use library

///// books
db.books.insertMany([
  { name: "Jinoyat va jazo", author: "Fyodor Dostoyevskiy", janri: "psixologik roman", year: 1866, copies: 5 },
  { name: "Sariq devni minib", author: "Xudoyberdi Toxtaboyev", janri: "bolalar romani", year: 1971, copies: 6 },
  { name: "Oydin tunlar", author: "Fyodor Dostoyevskiy", janri: "romantik hikoya", year: 1848, copies: 4 },
  { name: "Ikki eshik orasi", author: "O'tkir Hoshimov", janri: "roman", year: 1974, copies: 4 }
])

///// authors
db.authors.insertMany([
  {name: "Fyodor Dostoyevskiy",
  birthYear: 1821,
  mainGenre: "psixologik roman"},
  {name: "Xudoyberdi Toxtaboyev",
  birthYear: 1932,
  mainGenre: "bolalar romani"},
  {name: "O'tkir Hoshimov",
  birthYear: 1920,
  mainGenre: "roman"}
])

///// members
db.members.insertMany([
  {name: "Javohir", age: 22, joinDate: new Date("2023-02-10")},
  {name: "Asadbek", age: 18, joinDate: new Date("2023-05-15")},
  {name: "Shaxzod", age: 25, joinDate: new Date("2023-05-15")}
])

///// orders
db.orders.insertMany([
  {memberName: "Asadbek", bookName: "Jinoyat va jazo", orderDate: new Date(), quantity: 1},
  {memberName: "Shaxzod", bookName: "Sariq devni minib", orderDate: new Date(), quantity: 1}
])

/////////////// kitob qidiruvi

//// Muallif boyicha
db.books.find({author: "Fyodor Dostoyevskiy"})

//// Ja nr boyicha
db.books.find({janri: "roman"})

///////////// yangi a'zo qoshish
db.members.insertOne({name: "Sardor", age: 28, joinDate: new Date("2023-06-12")})

//////////////// buyurtma qilish

//// a'zo va kitobni tekshirish
const member = db.members.findOne({name: "Sardor"})
const book = db.books.findOne({ name: "Ikki eshik orasi"})

if (member && book && book.copies > 0) {
    //// buyurtma 
    db.orders.insertOne({
        memberName: member.name,
        bookName: book.name,
        orderDate: new Date(),
        quantity: 1
    })

    //// kitob nusxasini kamayishi
    db.books.updateOne(
        {name: book.name},
        {$inc: { copies: -1 }}
    )
}

/////////// eng kop buyurtma qilingan kitoblar

db.orders.aggregate([
  {$group: { _id: "$bookName", totalOrders: { $sum: "$quantity" }}},
  {$sort: { totalOrders: -1 }},
  {$limit: 1}
])

/////////// yoshi boyicha
db.members.aggregate([
  {$group: { _id: "$age", count: { $sum: 1 }}},
  {$sort: { _id: 1 }}
])

/////////// kitob janri boyicha
db.books.aggregate([
  {$group: { _id: "$janri", count: { $sum: 1 }}}
])

/////////////// Qoshimcha

///// jami azolar soni
db.members.countDocuments()

///// eng faol azo
db.orders.aggregate([
  {$group: { _id: "$memberName", totalOrders: { $sum: "$quantity" }}},
  {$sort: { totalOrders: -1 } },
  {$limit: 1 }
])