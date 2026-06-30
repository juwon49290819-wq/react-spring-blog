package blog;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;

@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final AuthService authService;

    public CommentService(
            CommentRepository commentRepository,
            PostRepository postRepository,
            UserRepository userRepository,
            AuthService authService
    ) {
        this.commentRepository = commentRepository;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.authService = authService;
    }

    @Transactional
    public CommentResponse createComment(int postId, String authorizationHeader, CommentRequest request) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        String content = request.getContent();

        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("댓글 내용은 필수입니다.");
        }

        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 사용자입니다."));

        Comment comment = new Comment(content, post, user);

        Comment savedComment = commentRepository.save(comment);

        return new CommentResponse(savedComment);
    }

    @Transactional(readOnly = true)
    public ArrayList<CommentResponse> getComments(int postId) {
        ArrayList<CommentResponse> responses = new ArrayList<>();

        for (Comment comment : commentRepository.findByPostId(postId)) {
            responses.add(new CommentResponse(comment));
        }

        return responses;
    }

    @Transactional
    public CommentResponse updateComment(int commentId, String authorizationHeader, CommentRequest request) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new IllegalArgumentException("댓글을 찾을 수 없습니다."));

        String content = request.getContent();

        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("댓글 내용은 필수입니다.");
        }

        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        if (!comment.getUser().getId().equals(userId)) {
            throw new ForbiddenException("작성자만 댓글을 수정할 수 있습니다.");
        }

        comment.setContent(content);

        return new CommentResponse(comment);
    }

    @Transactional
    public void deleteComment(int commentId, String authorizationHeader) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new IllegalArgumentException("댓글을 찾을 수 없습니다."));

        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        if (!comment.getUser().getId().equals(userId)) {
            throw new ForbiddenException("작성자만 댓글을 삭제할 수 있습니다.");
        }

        commentRepository.delete(comment);
    }

    @Transactional(readOnly = true)
    public ArrayList<CommentResponse> getCommentsByPostId(int postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        ArrayList<CommentResponse> responses = new ArrayList<>();

        for (Comment comment : commentRepository.findByPostId(post.getId())) {
            responses.add(new CommentResponse(comment));
        }

        return responses;
    }

}