import { useState, useEffect } from 'react'
import './App.css'
import PostItem from './components/PostItem';
import Modal from './components/Modal';
import LoginBox from './components/LoginBox';
import PostForm from './components/PostForm';
import SearchBox from './components/SearchBox';
import Pagination from './components/Pagination';

const API_URL = 'http://localhost:8080';

function App() {
  const [posts, setPosts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [contentValue, setContentValue] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState('');
  const [editCommentId, setEditCommentId] = useState(null);
  const [editCommentInput, setEditCommentInput] = useState('');

  const [email, setEmail] = useState('test@test.com');
  const [password, setPassword] = useState('1234');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('')
  const [signupName, setSignupName] = useState('')
  const [loginUserName, setLoginUserName] = useState('');
  const [loginUserId, setLoginUserId] = useState(null);

  useEffect(function() {
    fetchPostPage(0);
    checkLogin();
  }, []);

  async function signup() {
  if (signupEmail.trim() === '') {
    alert('이메일을 입력하세요.');
    return;
  }

  if (signupPassword.trim() === '') {
    alert('비밀번호를 입력하세요.');
    return;
  }

  if (signupName.trim() === '') {
    alert('이름을 입력하세요.');
    return;
  }

  const response = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: signupEmail,
      password: signupPassword,
      name: signupName
    })
  });

  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  alert('회원가입 성공! 이제 로그인하세요.');

  setSignupEmail('');
  setSignupPassword('');
  setSignupName('');
}

  async function fetchComments(postId) {
  const response = await fetch(`${API_URL}/posts/${postId}/comments`);
  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  setComments(data);
}

  async function fetchPostPage(pageNumber) {
  try {
    setLoading(true);

    const response = await fetch(`${API_URL}/posts/page?page=${pageNumber}&size=5`);
    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setPosts(data.content);
    setPage(data.number);
    setTotalPages(data.totalPages);

  } catch (error) {
    console.log('페이지 게시글 불러오기 실패:', error);
  } finally {
    setLoading(false);
  }
}

  async function searchPosts() {
    if (searchKeyword.trim() === '') {
      alert('검색어를 입력하세요');
      return;
    }

    const response = await fetch(`${API_URL}/posts/search?keyword=${encodeURIComponent(searchKeyword)}`);
    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setPosts(data);
  }

  async function checkLogin() {
  const token = localStorage.getItem('token');

  if (token === null) {
    return;
  }

  const response = await fetch(`${API_URL}/me`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');

    setLoginUserName('');
    setLoginUserId(null);
    return;
  }

  localStorage.setItem('userName', data.name);
localStorage.setItem('userId', data.id);

setLoginUserName(data.name);
setLoginUserId(data.id);
}

  async function login() {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('userName', data.name);
    localStorage.setItem('userId', data.userId);

    setLoginUserId(data.userId);
    setLoginUserName(data.name);

    alert('로그인 성공');
  }

  async function addPost() {
    if (inputValue.trim() === '') {
      alert('제목을 입력하세요.');
      return;
    }

    if (contentValue.trim() === '') {
      alert('내용을 입력하세요.');
      return;
    }

    const token = localStorage.getItem('token');

    if (token === null) {
      alert('로그인이 필요합니다.');
      return;
    }

    if (editId === null) {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: inputValue,
          content: contentValue
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert('게시글 작성 성공');
      fetchPostPage(0);

    } else {
      const response = await fetch(`${API_URL}/posts/${editId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: inputValue,
          content: contentValue
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert('게시글 수정 성공');
      setEditId(null);
      fetchPostPage(page);
    }

    setInputValue('');
    setContentValue('');
  }

      async function addComment() {
      if (selectedId === null) {
        alert('게시글을 선택하세요.');
        return;
      }

      if (commentInput.trim() === '') {
        alert('댓글 내용을 입력하세요.');
        return;
      }

      const token = localStorage.getItem('token');

      if (token === null) {
        alert('로그인이 필요합니다.');
        return;
      }

      const response = await fetch(`${API_URL}/posts/${selectedId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          content: commentInput
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setCommentInput('');
      fetchComments(selectedId);
    }

    async function deleteComment(commentId) {
      const token = localStorage.getItem('token');

      if (token === null) {
        alert('로그인이 필요합니다.');
        return;
      }

      const response = await fetch(`${API_URL}/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.message);
        return;
      }

      alert('댓글 삭제 성공');
      fetchComments(selectedId);
    }

    function startEditComment(comment) {
    setEditCommentId(comment.id);
    setEditCommentInput(comment.content);
    }

    async function updateComment(commentId) {
  if (editCommentInput.trim() === '') {
    alert('댓글 내용을 입력하세요.');
    return;
  }

  const token = localStorage.getItem('token');

  if (token === null) {
    alert('로그인이 필요합니다.');
    return;
  }

  const response = await fetch(`${API_URL}/comments/${commentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      content: editCommentInput
    })
  });

  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  alert('댓글 수정 성공');

  setEditCommentId(null);
  setEditCommentInput('');
  fetchComments(selectedId);
}

  async function handleDelete(id) {
    const token = localStorage.getItem('token');

    if (token === null) {
      alert('로그인이 필요합니다.');
      return;
    }

    const response = await fetch(`${API_URL}/posts/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const data = await response.json();
      alert(data.message);
      return;
    }

    alert('게시글 삭제 성공');
    setModalOpen(false);
    fetchPostPage(0);
  }

  function handleEdit(post) {
    setInputValue(post.title);
    setContentValue(post.content);
    setEditId(post.id);
  }

  async function handleLike(id) {
    const token = localStorage.getItem('token');

    if (token === null) {
      alert('로그인이 필요합니다.');
      return;
    }

    const response = await fetch(`${API_URL}/posts/${id}/like`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    const copy = posts.map(function(post) {
      if (post.id === id) {
        return data;
      } else {
        return post;
      }
    });

    setPosts(copy);
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');

    setLoginUserName('');
    setLoginUserId(null);
    alert('로그아웃 완료');
  }

  async function increaseViewCount(id) {
    const response = await fetch(`${API_URL}/posts/${id}/view`, {
      method: 'POST'
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    const copy = posts.map(function(post) {
      if (post.id === id) {
        return data;
      } else {
        return post;
      }
    });

    setPosts(copy);
    setSelectedId(id);
    fetchComments(id);
    setModalOpen(true);
  }

  const selectedPost = posts.find(function(post) {
    return post.id === selectedId;
  });

  return (
    <div className='App'>

      <div className='black-nav'>
        <h4>ReactBlog</h4>
      </div>

         <LoginBox
            signupEmail={signupEmail}
            setSignupEmail={setSignupEmail}
            signupPassword={signupPassword}
            setSignupPassword={setSignupPassword}
            signupName={signupName}
            setSignupName={setSignupName}
            signup={signup}

            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            login={login}
            logout={logout}
            loginUserName={loginUserName}
          />
      
        {/* 가나다 정렬 */}
      <button onClick={function() {
        const sortedPosts = [...posts].sort(function(a, b) {
          return a.title.localeCompare(b.title);
        });

        setPosts(sortedPosts);
      }}>
        가나다순정렬
      </button>

        <SearchBox
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
          searchPosts={searchPosts}
          fetchPostPage={fetchPostPage}
        />

         <PostForm
            inputValue={inputValue}
            setInputValue={setInputValue}
            contentValue={contentValue}
            setContentValue={setContentValue}
            addPost={addPost}
            editId={editId}
          />

      {
        loading === true ? <p>불러오는 중...</p> : null
      }
        {/* 포스트 프롭 상속 */}
      {
        posts.map(function(post) {
          return (
            <PostItem
              key={post.id}
              post={post}
              loginUserId={loginUserId}
              handleDelete={handleDelete}
              handleLike={handleLike}
              handleEdit={handleEdit}
              increaseViewCount={increaseViewCount}
            />
          )
        })
      }
      <Pagination
        page={page}
        totalPages={totalPages}
        fetchPostPage={fetchPostPage}
      />
          {/* 모달 프롭 상속 */}
      {
        modalOpen === true ? 
        <Modal
          post={selectedPost}
          comments={comments}
          loginUserId={loginUserId}
          commentInput={commentInput}
          setCommentInput={setCommentInput}
          addComment={addComment}
          deleteComment={deleteComment}
          editCommentId={editCommentId}
          editCommentInput={editCommentInput}
          setEditCommentInput={setEditCommentInput}
          startEditComment={startEditComment}
          updateComment={updateComment}
          setModalOpen={setModalOpen}
        /> : null
      }

    </div>
  );
}

export default App