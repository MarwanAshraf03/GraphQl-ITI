import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./schema.js";
import { v4 as uuidv4 } from "uuid";
import db from "./data.js";

const resolvers = {
  Query: {
    users() {
      return db.users;
    },
    posts() {
      return db.posts;
    },
    user(_, args, context) {
      return db.users.find((user) => user.id == args.id);
    },
    post(_, args, context) {
      return db.posts.find((post) => post.id == args.id);
    },
  },
  User: {
    posts(parent) {
      return db.posts.filter((post) => post.user_id == parent.id);
    },
  },
  Post: {
    user(parent) {
      return db.users.find((user) => user.id == parent.user_id);
    },
  },
  Mutation: {
    deleteUser(_, args) {
      db.users = db.users.filter((user) => user.id != args.id);
      return db.users;
    },
    deletePost(_, args) {
      db.posts = db.posts.filter((post) => post.id != args.id);
      return db.post;
    },
    updateUser(_, args) {
      db.users = db.users.map((user) => {
        if (user.id == args.id) {
          return { ...user, ...args.edits };
        }
        return user;
      });

      return db.users.find((user) => user.id == args.id);
    },
    addUser(_, args) {
      let user = {
        ...args.user,
        id: uuidv4(),
      };
      db.users.push(user);
      return user;
      // { id: 1, name: "marwan", email: "marwan@ashraf.com" },
    },
    updatePost(_, args) {
      db.posts = db.posts.map((post) => {
        if (post.id == args.id) {
          return { ...post, ...args.edits };
        }
        return post;
      });

      return db.posts.find((post) => post.id == args.id);
    },
    addPost(_, args) {
      let post = {
        ...args.post,
        id: uuidv4(),
      };
      db.posts.push(post);
      return post;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (err) => {
    return err.message;
  },
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4001 },
});
console.log(`🚀  Server ready at: ${url}`);
