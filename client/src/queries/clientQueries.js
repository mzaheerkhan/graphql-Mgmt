import { gql } from "@apollo/client";

//! Query to get all clients
export const GET_CLIENTS = gql`
query getClients{
    clients{
        id,
        name,
        phone,
        email
    }
}`

