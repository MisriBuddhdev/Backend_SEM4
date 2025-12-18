const event = require("events")
const newEmmiter = new event()
newEmmiter.on('greet',(name)=>{
    console.log(`${name}`)
})
setInterval(()=>{
    newEmmiter.emit('greet','misri')
},2000)