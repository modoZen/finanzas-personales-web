import { useState, type FC } from 'react';
import { generatePath, Link } from 'react-router';
import ErrorNotice from '@/shared/components/ErrorNotice/ErrorNotice';
import Spinner from '@/shared/components/Spinner/Spinner';
import PostForm from '../../components/PostForm/PostForm';
import type { Post } from '../../domain/post';
import { exampleRoutes } from '../../example.routes';
import { useCreatePost } from '../../hooks/useCreatePost/useCreatePost';
import { usePosts } from '../../hooks/usePosts/usePosts';

const ExamplePage: FC = () => {
  const { data: posts, isPending, isError } = usePosts();
  const createPost = useCreatePost();
  const [isShow, setIsShow] = useState(false);

  const openForm = (): void => {
    createPost.reset();
    setIsShow(true);
  };

  const closeForm = (): void => {
    createPost.reset();
    setIsShow(false);
  };

  const submitPost = (post: Omit<Post, 'id'>): void => {
    createPost.mutate(post, { onSuccess: () => setIsShow(false) });
  };

  return (
    <section className='flex flex-col gap-4'>
      <h1 className='text-title'>Ejemplo</h1>
      {isPending && <Spinner />}
      {isError && <ErrorNotice title='Algo salió mal' message='No se pudieron cargar los posts.' />}
      {posts && (
        <ul className='flex flex-col gap-2'>
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                to={generatePath(exampleRoutes.detail, { id: String(post.id) })}
                className='text-primary underline hover:text-primary-hover'
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className='flex flex-col items-start gap-2'>
        {isShow ? (
          <PostForm onSubmit={submitPost} onCancel={closeForm} isPending={createPost.isPending} />
        ) : (
          <button
            type='button'
            onClick={openForm}
            className='rounded-md bg-primary px-4 py-2 text-on-primary hover:bg-primary-hover'
          >
            Nuevo post
          </button>
        )}
        {createPost.isSuccess && (
          <p>
            Post creado con id {createPost.data.id}. La API de ejemplo no lo guarda, así que no
            aparece en la lista.
          </p>
        )}
        {createPost.isError && (
          <ErrorNotice title='Algo salió mal' message='No se pudo crear el post.' />
        )}
      </div>
    </section>
  );
};

export default ExamplePage;
