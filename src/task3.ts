const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments';

interface IComment {
  id: number;
  email: string;
}

export const getData = async (url: string) => {
  try {
    new URL(url);
  } catch (error) {
    throw new Error('Некорректный URL');
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  return (await response.json()) as IComment[];
};

getData(COMMENTS_URL)
  .then(data => {
    data.forEach(comment => {
      console.log(`ID: ${comment.id}, Email: ${comment.email}`);
    });
  })
  .catch(error => {
    console.error('Произошла ошибка:', error.message);
  });
