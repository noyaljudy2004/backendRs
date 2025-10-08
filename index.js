//import json server library
const jsonServer=require('json-server')
//create a express like server
const rBuilderServer=jsonServer.create()
//tell json server to use db.json as its data source
const router=jsonServer.router('db.json')
//add useful middlewares-cors,logging etc
const middleware=jsonServer.defaults()

rBuilderServer.use(router)
rBuilderServer.use(middleware)

const PORT=process.env.PORT || 3000
rBuilderServer.listen(PORT,()=>{
    console.log(`rbServer running at port ${PORT} and waiting for client request`);
    
})