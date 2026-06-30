package blog;

import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;

@RestController
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @PostMapping("/posts/{postId}/comments")
    public CommentResponse createComment(
            @PathVariable int postId,
            @RequestHeader("Authorization") String authorizationHeader,
            @RequestBody CommentRequest request
    ) {
        return commentService.createComment(postId, authorizationHeader, request);
    }

    @PutMapping("/comments/{commentId}")
    public CommentResponse updateComment(
            @PathVariable int commentId,
            @RequestHeader("Authorization") String authorizationHeader,
            @RequestBody CommentRequest request
    ) {
        return commentService.updateComment(commentId, authorizationHeader, request);
    }

    @DeleteMapping("/comments/{commentId}")
    public void deleteComment(
            @PathVariable int commentId,
            @RequestHeader("Authorization") String authorizationHeader
    ) {
        commentService.deleteComment(commentId, authorizationHeader);
    }

    @GetMapping("/posts/{postId}/comments")
    public ArrayList<CommentResponse> getCommentsByPostId(@PathVariable int postId) {
        return commentService.getCommentsByPostId(postId);
    }
}