const express = require('express');

module.exports = (getModels) => {
  const router = express.Router();

  // Get all blogs
  router.get('/', async (req, res) => {
    try {
      const { BlogPost } = getModels();
      const blogs = await BlogPost.find({});
      res.json({ success: true, blogs });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to fetch blogs' });
    }
  });

  // Get single blog post
  router.get('/:id', async (req, res) => {
    try {
      const { BlogPost } = getModels();
      const blog = await BlogPost.findById(req.params.id);
      if (!blog) {
        return res.status(404).json({ success: false, message: 'Blog post not found' });
      }
      res.json({ success: true, blog });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to retrieve blog details' });
    }
  });

  // Add comment to blog post
  router.post('/:id/comments', async (req, res) => {
    try {
      const { user, text } = req.body;
      const { BlogPost } = getModels();

      if (!user || !text) {
        return res.status(400).json({ success: false, message: 'Please provide user name and comment text' });
      }

      const blog = await BlogPost.findById(req.params.id);
      if (!blog) {
        return res.status(404).json({ success: false, message: 'Blog post not found' });
      }

      const updatedComments = [...(blog.comments || []), { user, text, date: new Date() }];
      const updatedBlog = await BlogPost.findByIdAndUpdate(req.params.id, { comments: updatedComments }, { new: true });

      res.status(201).json({ success: true, blog: updatedBlog });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to add comment' });
    }
  });

  return router;
};
