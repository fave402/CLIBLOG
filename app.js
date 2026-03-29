// readline
// fs

// const readline = require('readline');
// const fs = require('fs');
// try {
//
// }catch (err) { }

// Import required modules
import readline from "readline"; // For handling user input in CLI
import fs from "fs"; // For reading and writing files

// File to store blog posts
const myBlogFile = "myBlogPosts.json";

// Function to retrieve blog posts from the JSON file
const getMyPosts = () => {
  try {
    if (fs.existsSync(myBlogFile)) { 
      const data = fs.readFileSync(myBlogFile, "utf-8"); 
      return JSON.parse(data || "[]"); 
    }
  } catch (err) {
    console.error("Error reading blog posts:", err);
  }
  return []; // Return empty array if file doesn't exist or on error
};

// Function to save blog posts to the JSON file
const saveMyPosts = (posts) => {
  fs.writeFileSync(myBlogFile, JSON.stringify(posts, null, 2), "utf-8"); // Write data with indentation
};

// Load blog posts into memory
let blogPosts = getMyPosts();

// Initialize readline interface for CLI input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Handle user menu selection 
const userOptions = (option) => {
  const actions = {
    "1": createBlogPost,
    "2": viewBlogPosts,
    "3": editBlogPosts,
    "4": deleteBlogPosts,
    "5": () => {
      console.log("Exiting the Main Blog Menu. Goodbye!");
      rl.close();
    }
  };

  const action = actions[option];

  if (action) {
    action(); // Execute the corresponding function
  } else {
    console.log("Invalid choice. Please select a valid option.");
    blogMenu(); // Return to menu if input is invalid
  }
};

// Display main blog menu
const blogMenu = () => {
  console.log(`
Welcome to the Main Blog Menu!
Please select an option:

1. Create a new blog post
2. View all blog posts
3. Edit an existing blog post
4. Delete a blog post
5. Exit
  `);

  rl.question(
    "Enter your choice (1-5): ",
    (option) => {
      userOptions(option);
    }
  );
};

// Create a new blog post
const createBlogPost = () => {
  rl.question("Enter the title of your blog post: ", (title) => {
    rl.question("Enter the content of your blog post: ", (content) => {
      const createdAt = new Date().toLocaleString(); // Record current date/time
      blogPosts.push({ title, content, createdAt }); // Add post to array
      saveMyPosts(blogPosts); // Save updated posts
      console.log("Blog post has been created successfully!");
      blogMenu(); 
    });
  });
};

// View all blog posts
const viewBlogPosts = () => {
  blogPosts = getMyPosts(); // Refresh posts from file
  console.log("\nMy Blog Posts:");

  if (blogPosts.length === 0) {
    console.log(
      "\nNo blog posts found. You can create a new post to see it here."
    );
  } else {
    blogPosts.forEach(({ title, content, createdAt }, index) => {
      console.log(`\nPost ${index + 1}:`);
      console.log(`Title: ${title}`);
      console.log(`Content: ${content}`);
      console.log(`Created At: ${createdAt}`);
    });
  }

  blogMenu(); 
};

// Edit an existing blog post
const editBlogPosts = () => {
  if (blogPosts.length === 0) {
    console.log(
      "\nNo blog posts available to edit. Please create a new post first."
    );
    return blogMenu();
  }

  rl.question(
    "Enter the number of the blog post you want to edit: ",
    (number) => {
      const index = parseInt(number, 10) - 1; // Convert to zero-based index

      if (isNaN(index)) {
        console.log("\nInvalid input. Please enter a valid number.");
        return editBlogPosts();
      }

      if (index >= 0 && index < blogPosts.length) {
        const post = blogPosts[index];
        console.log(`\nEditing Post ${index + 1}:`);
        console.log(`Current Title: ${post.title}`);
        console.log(`Current Content: ${post.content}`);

        rl.question(
          "Enter the new title (leave blank to keep current): ",
          (newTitle) => {
            rl.question(
              "Enter the new content (leave blank to keep current): ",
              (newContent) => {
                // Update post with new values or keep existing
                blogPosts[index] = {
                  ...post,
                  title: newTitle || post.title,
                  content: newContent || post.content,
                };
                saveMyPosts(blogPosts); 
                console.log("Blog post has been updated successfully!");
                blogMenu();
              }
            );
          }
        );
      } else {
        console.log(
          "\nBlog post not found. Please enter a valid post number."
        );
        blogMenu();
      }
    }
  );
};

// Delete a blog post
const deleteBlogPosts = () => {
  if (blogPosts.length === 0) {
    console.log(
      "\nNo blog posts available to delete. Please create a post first."
    );
    return blogMenu();
  }

  rl.question(
    "Enter the number of the blog post you want to delete: ",
    (number) => {
      const index = parseInt(number, 10) - 1;

      if (isNaN(index)) {
        console.log("\nInvalid input. Please enter a valid number.");
        return editBlogPosts();
      }

      if (index >= 0 && index < blogPosts.length) {
        blogPosts.splice(index, 1); // Remove the post
        saveMyPosts(blogPosts); // Save updated posts
        console.log("Blog post has been deleted successfully!");
      } else {
        console.log("\nBlog post not found. Please enter a valid number.");
      }

      blogMenu(); 
    }
  );
};

// Start the application by displaying the menu
blogMenu();