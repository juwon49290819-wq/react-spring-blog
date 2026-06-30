package blog;

public class CommentResponse {

    private Integer id;
    private String content;
    private Integer postId;
    private Integer userId;
    private String userName;

    public CommentResponse(Comment comment) {
        this.id = comment.getId();
        this.content = comment.getContent();
        this.postId = comment.getPost().getId();
        this.userId = comment.getUser().getId();
        this.userName = comment.getUser().getName();
    }

    public Integer getUserId() {
        return userId;
    }

    public String getUserName() {
        return userName;
    }

    public Integer getId() {
        return id;
    }

    public String getContent() {
        return content;
    }

    public Integer getPostId() {
        return postId;
    }
}