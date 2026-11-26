/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 6: StoryDetails - the page of one story.
import styles from './StoryDetails.module.css'
import defaultNews from '../../assets/default-news.svg'

/**
 * @param {object} props
 * @param {{ title: string, author: string, description: string, content: string, urlToImage: string|null }} props.story
 */
export default function StoryDetails({ story }) {
  // TODO: show the image (or the default image), the description and the content (the title is welcome too)
  return(
    <article className={styles.card} >
      <h1>{story.title}</h1>
      <img src={story.urlToImage || defaultNews }/>
      <p>{story.description}</p>
      <p>{story.content}</p>
      <p>{story.author}</p>
      </article>
  ) 
  
}
