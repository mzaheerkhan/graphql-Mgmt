import { gql } from "@apollo/client";
//! Mutation to add a client
export const ADD_CLIENT = gql`
mutation addNewClient($name:String!,$email:String!,$phone:String!){
    addClient(name:$name,email:$email,phone:$phone){
        id,
        name,
        email,
        phone
    }
}`

//! Delete a client
export const DELETE_CLIENT = gql`
mutation deleteClient($id:ID!){
    deleteClient(id:$id){
        id
    }
}
`