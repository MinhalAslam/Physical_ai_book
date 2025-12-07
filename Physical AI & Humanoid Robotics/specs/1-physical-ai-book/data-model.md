# Data Model: Physical AI Book

## Content Entities

### Book
- **Attributes**:
  - title: string (Physical AI Educational Book)
  - description: string (Comprehensive guide to Physical AI and embodied intelligence)
  - version: string (Semantic version of the book)
  - publicationDate: date (Date of publication/release)
  - targetAudience: string (Beginners to intermediate learners)
  - totalChapters: number (Total number of chapters in the book)

### Chapter
- **Attributes**:
  - id: string (Unique identifier for the chapter)
  - title: string (Title of the chapter)
  - description: string (Brief description of chapter content)
  - position: number (Order of the chapter in the book)
  - lessonsCount: number (Number of lessons in the chapter)
  - estimatedTime: number (Estimated time to complete in minutes)

### Lesson
- **Attributes**:
  - id: string (Unique identifier for the lesson)
  - title: string (Title of the lesson)
  - description: string (Brief description of lesson content)
  - position: number (Order of the lesson within the chapter)
  - chapterId: string (Reference to parent chapter)
  - content: string (Main content of the lesson in Markdown format)
  - objectives: array of strings (Learning objectives for the lesson)
  - prerequisites: array of strings (Knowledge required before this lesson)
  - examples: array of objects (Code examples and practical exercises)

### ContentBlock
- **Attributes**:
  - id: string (Unique identifier for the content block)
  - type: string (Type of content: text, code, image, exercise, note)
  - content: string (The actual content)
  - lessonId: string (Reference to parent lesson)
  - position: number (Order of the content block in the lesson)

### MediaResource
- **Attributes**:
  - id: string (Unique identifier for the media resource)
  - filename: string (Name of the file)
  - path: string (Path to the resource)
  - type: string (Type: image, video, pdf, code, etc.)
  - description: string (Brief description of the resource)
  - associatedLessonId: string (Reference to the lesson using this resource)

## Relationships

- Book **has many** Chapters
- Chapter **has many** Lessons
- Lesson **has many** ContentBlocks
- Lesson **has many** MediaResources
- ContentBlock **belongs to** Lesson
- MediaResource **belongs to** Lesson

## Validation Rules

### Book
- Title must be between 5-100 characters
- Description must be between 10-500 characters
- Version must follow semantic versioning (e.g., 1.0.0)
- Target audience must be one of: ["beginner", "intermediate", "advanced", "beginner-to-intermediate"]

### Chapter
- Title must be between 5-100 characters
- Description must be between 10-200 characters
- Position must be a positive integer
- Estimated time must be between 15-180 minutes

### Lesson
- Title must be between 5-100 characters
- Description must be between 10-200 characters
- Position must be a positive integer within the chapter
- Objectives must contain at least one item
- Content must not be empty

### ContentBlock
- Type must be one of: ["text", "code", "image", "exercise", "note", "warning", "tip"]
- Position must be a positive integer within the lesson
- Content must not be empty when type is not "image"

### MediaResource
- Filename must not be empty
- Type must be a valid media type
- Path must be a valid relative path from the static directory

## State Transitions (if applicable)

### Lesson State
- draft → review (when initial content is completed)
- review → approved (when content is reviewed and approved)
- approved → published (when content is ready for public access)
- published → archived (when content is outdated but preserved for reference)

## Additional Constraints

- Each chapter must have at least 1 lesson and no more than 10 lessons
- Each lesson must have a unique position within its chapter
- All content must follow accessibility guidelines (WCAG 2.1 AA)
- Media resources must have appropriate alternative text descriptions
- All code examples must be properly formatted and syntax-highlighted