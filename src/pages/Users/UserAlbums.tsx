import { Link, useLoaderData, type LoaderFunctionArgs } from 'react-router-dom';
import type { UserAlbumTypes } from '../../types/types';


// eslint-disable-next-line react-refresh/only-export-components
export const userAlbumsLoader = async ({ params }: LoaderFunctionArgs) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}/albums`);
    const albums = await response.json();
    return albums;
}

function Albums() {
  const albums = useLoaderData() as UserAlbumTypes[];
  return (
   <>
    <h2>Albums</h2>
    <ul>
       {albums.map((albums) => (
           <li key={albums.id}>
           <Link to= {`users/${albums.userId}/albums/${albums.id}`}>{albums.title} </Link>
           </li>
       ))
   }
    </ul>
    </>
  )
}

export default Albums