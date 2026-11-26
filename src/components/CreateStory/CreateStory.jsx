/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 7: CreateStory - a form to add a story by hand.
import styles from './CreateStory.module.css'
import { useRef , useContext , useState  } from 'react'
import { NewsContext } from '../../context/NewsContext'
import NewsStory from '../NewsStory/NewsStory'
export default function CreateStory() {
  // TODO: const { addStory } = useContext(NewsContext)
  // TODO: a ref for every field: title, author, description, content, image (a file input)
  // TODO: a <form> with a <label> for every field (Title, Author, Description, Content, Image)
  //       and a submit button
  // TODO: on submit:
  //   - event.preventDefault()
  //   - read the values from ref.current.value, and the file from ref.current.files[0]
  //   - build a story object with the same fields as the API:
  //       { author, title, description, content, urlToImage }   (no file -> urlToImage: null)
  //   - addStory(story)
  //   - show the success message: "Story created successfully!"
  //   - clear the fields and put the cursor in the title field: titleRef.current.focus()
  const { addStory } = useContext(NewsContext)
  const [message, setMessage] = useState('')
  const titleRef = useRef(null)
  const authorRef = useRef(null)
  const descriptionRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)
function handleSubmit(event) {
    event.preventDefault()
 const imageFile = imageRef.current.files[0]
 const story = {
      author: authorRef.current.value,
      title: titleRef.current.value,
      description: descriptionRef.current.value,
      content: contentRef.current.value,
      urlToImage: imageFile
        ? URL.createObjectURL(imageFile)
        : null
    }
addStory(story)
 setMessage('Story created successfully!')
 event.target.reset()
 titleRef.current.focus()
  }
  return (
     <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="title">Title</label>
      <input id="title" type="text" ref={titleRef} />

      <label htmlFor="author">Author</label>
      <input id="author" type="text" ref={authorRef} />

      <label htmlFor="description">Description</label>
      <textarea id="description" ref={descriptionRef} />

      <label htmlFor="content">Content</label>
      <textarea id="content" ref={contentRef} />

      <label htmlFor="image">Image</label>
      <input id="image" type="file" ref={imageRef} />

      <button type="submit">Create Story</button>

      {message && <p>{message}</p>}
    </form>
  )
}
