function PostItem(props) {
  const isOwner = props.loginUserId === props.post.userId;

  return (
    <div className='list'>

      <h4 onClick={function() {
        props.increaseViewCount(props.post.id);
      }}>
        {props.post.title}
      </h4>

      <span onClick={function() {
        props.handleLike(props.post.id);
      }}>
        👍
      </span> {props.post.likeCount || 0}

      <p>조회수: {props.post.viewCount || 0}</p>

      <p>작성자: {props.post.userName}</p>

      <p>
        작성일: {props.post.createdAt?.substring(0, 10)}
      </p>

      {
        props.post.updatedAt
          ? <p>수정일: {props.post.updatedAt.substring(0, 10)}</p>
          : null
      }

      {
        isOwner === true
        ? (
          <>
            <button onClick={function() {
              props.handleDelete(props.post.id);
            }}>
              삭제
            </button>

            <button onClick={function() {
              props.handleEdit(props.post);
            }}>
              수정
            </button>
          </>
        )
        : null
      }

    </div>
  )
}

export default PostItem;