const typeDefs = `#graphql
type Query{
    # GET Apis
    users:[User]
    user(id:ID!):User
    posts: [Post]
    post(id:ID!): Post
}

type Mutation {
    deleteUser(id: ID!): [User]
    updateUser(id: ID!, edits: UserUpdate!): User
    addUser(user: UserInput!): User
    deletePost(id: ID!): [Post]
    updatePost(id: ID!, edits: PostUpdate!): Post
    addPost: Post
}

type User{
    id:ID,
    name:String,
    email:String!,
    posts: [Post!]
}


type Post{
    id:ID!
    title:String!,
    content: String!,
    user:User!
}



input UserInput{
    name:String!,
    email:String!,
}

input PostInput{
    title:String!,
    content: String!
}
input UserUpdate{
    name:String,
    email:String,
}

input PostUpdate{
    title:String,
    content: String
}

`;

export default typeDefs;
