import { clients, projects } from "../sampleData.js";
import Client from "../models/Client.js";
import Project from "../models/Project.js";

import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLID,
  GraphQLSchema,
  GraphQLNonNull,
  GraphQLList,
  GraphQLEnumType
} from "graphql";

//! Client Type
const ClientType = new GraphQLObjectType({
  name:'client',
  fields:()=>({
    id:{type:GraphQLID},
    name:{type:GraphQLString},
    email:{type:GraphQLString},
    phone:{type:GraphQLString},
    project:{
      type:ProjectType,
      resolve(parent){
        return Project.find(
          {clientId:parent.id}
        )
      }
    }
  })
 })
//! Project Type
const ProjectType = new GraphQLObjectType({
  name:'project',
  fields:()=>({
    id:{type:GraphQLID},
    name:{type:GraphQLString},
    description:{type:GraphQLString},
    status:{type:GraphQLString},
    client:{
        type:ClientType,
        resolve(parent){
          return Client.findById(
            parent.clientId
          )
        }
    }
  })
 })
//! Root Query
const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: () => ({
    clients: {
      type: new GraphQLList(ClientType),
      resolve(parent, args) {
        return Client.find();
      },
    },
    client: {
      type: ClientType,
      args: { id: { type: GraphQLID } },
      resolve(parent, args) {
        return Client.findById(args.id);
      },
    },
    projects:{
        type:new GraphQLList(ProjectType),
        resolve(parent, args){
            return Project.find();
        }
    }
    ,
    project: {
      type: ProjectType,
      args: { id: { type: GraphQLID } },
      resolve(parent, args) {
        return Project.findById(args.id);
      },
    },
  }),
});
//! Mutations
const mutations = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    addClient: {
      type: ClientType,
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        phone: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve(_, args) {
        const newClient = new Client( {
          id: String(clients.length + 1),
          name: args.name,
          email: args.email,
          phone: args.phone,
        });
       return  newClient.save();
       
      },
    },
    deleteClient:{
      type:ClientType,
      args:{
        id:{type:new GraphQLNonNull(GraphQLID)}
      },
      resolve(_,args){
        Project.deleteMany({clientId:args.id}).catch(err=>console.log(err));
        return Client.findByIdAndDelete(args.id);
         
      }
    },
    addProject:{
      type:ProjectType,
      args:{
        name:{type:new GraphQLNonNull(GraphQLString)},
        description:{type:new GraphQLNonNull(GraphQLString)},
        status:{type:new GraphQLEnumType({
          name:'ProjectStatus',
          values:{
            new:{value:"Not Started"},
            progress:{value:"In Progress"},
            completed:{value:"Completed"}
          },
          defaultValue:"Not Started"
        })},
        clientId:{type:new GraphQLNonNull(GraphQLID)}
      },
      resolve(_,args){
        const newProject = new Project({
          name:args.name,
          description:args.description,
          status:args.status,
          clientId:args.clientId
        })
        return newProject.save();
      }
    },
    updateProject:{
      type:ProjectType,
      args:{
        id:{type:new GraphQLNonNull(GraphQLID)},
        name:{type:GraphQLString},
        description:{type:GraphQLString},
        status:{type:new GraphQLEnumType({
          name:'ProjectStatusUpdate',
          values:{
            new:{value:"Not Started"},
            progress:{value:"In Progress"},
            completed:{value:"Completed"}
          },
        })}
      },
      resolve(_,args){
        return Project.findByIdAndUpdate(
          args.id,
          {
            $set:{
              name:args.name,
              description:args.description,
              status:args.status
            }
          },
          {new:true}
        )
      }
    },
    deleteProject:{
      type:ProjectType,
      args:{
        id:{type:new GraphQLNonNull(GraphQLID)}
      },
      resolve(_,args){
        return Project.findByIdAndDelete(args.id)
      }
    }
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: mutations,
});