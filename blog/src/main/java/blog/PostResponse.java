package blog;

import java.time.LocalDateTime;

public class PostResponse {

    private int id;
    private String title;
    private String content;
    private Integer userId;
    private String userName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private int likeCount;
    private int viewCount;

    public PostResponse(Post post) {
        this(post, 0);
    }

    public PostResponse(Post post, int likeCount) {
        this.id = post.getId();
        this.title = post.getTitle();
        this.content = post.getContent();
        this.userId = post.getUser().getId();
        this.userName = post.getUser().getName();
        this.createdAt = post.getCreatedAt();
        this.updatedAt = post.getUpdatedAt();
        this.likeCount = likeCount;
        this.viewCount = post.getViewCount();
    }

    public int getLikeCount() {
        return likeCount;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public int getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getContent() {
        return content;
    }

    public Integer getUserId() {
        return userId;
    }

    public int getViewCount() {
        return viewCount;
    }

    public String getUserName() {
        return userName;
    }
}