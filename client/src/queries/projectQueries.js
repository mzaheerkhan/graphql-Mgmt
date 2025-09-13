import { gql } from "@apollo/client";

//! Query to get all projects
export const GET_PROJECTS = gql`
query getProjects{
    projects{
        id,
        name,
        description,
        status
    }
}`

//! Query to get a single project by ID
export const GET_PROJECT = gql`
query getProject($id: ID!){
    project(id: $id){
        id,
        name,
        description,
        status,
        client{
            id,
            name,
            email,
            phone
        }
    }
}`

