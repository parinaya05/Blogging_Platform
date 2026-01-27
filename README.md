# Blogging Platform

This project is a full-stack blogging platform that allows authors to create and manage blog posts, while administrators moderate and control the content published on the platform. The system follows a role-based access model and includes a post approval workflow to ensure content quality.

## Project Overview

The platform supports two types of users: Authors and Admins.

Authors can write blog posts and manage their own content. Admins are responsible for approving posts, managing categories, and moderating comments. Only approved posts are visible to the public.

## User Roles

### Author
- Create, edit, and delete their own blog posts
- View posts by status (draft, pending approval, approved)
- Reply to comments on their posts

### Admin
- View and manage all blog posts
- Approve or reject posts submitted by authors
- Create, update, and delete categories
- Delete inappropriate comments
- Manage users

## Pages

### Home Page
- Displays all approved and published blog posts
- Search blogs by title
- Filter blogs by category

### Blog Details Page
- Displays full blog content
- Shows author information
- Allows users to view and add comments

### Create / Edit Blog Page (Author Only)
- Rich text editor for blog content
- Category selection
- Tag management
- Save as draft or submit for approval

### Author Dashboard
- View drafted posts
- View pending approval posts
- View approved posts
- Optional analytics section

### Admin Dashboard
- Approve or reject blog posts
- Manage categories
- View and delete comments

## Core Features
- Blog creation and management system with full CRUD operations
- Commenting system with admin moderation
- Role-based authentication and authorization
- Post approval workflow controlled by admin
