package blog;

import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Optional;

@Service
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final AuthService authService;
    private final PostLikeRepository postLikeRepository;

    public PostService(
            PostRepository postRepository,
            UserRepository userRepository,
            AuthService authService,
            PostLikeRepository postLikeRepository
    ) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.authService = authService;
        this.postLikeRepository = postLikeRepository;
    }

    @Transactional(readOnly = true)
    public ArrayList<PostResponse> getPosts() {
        ArrayList<PostResponse> responses = new ArrayList<>();

        for (Post post : postRepository.findAll(Sort.by(Sort.Direction.DESC, "id"))) {
            int likeCount = postLikeRepository.countByPostId(post.getId());
            responses.add(new PostResponse(post, likeCount));
        }

        return responses;
    }

    @Transactional(readOnly = true)
    public PostResponse getPost(int id) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        int likeCount = postLikeRepository.countByPostId(post.getId());

        return new PostResponse(post, likeCount);
    }

    @Transactional
    public PostResponse createPost(String authorizationHeader, PostRequest request) {
        String title = request.getTitle();
        String content = request.getContent();

        if (title == null || title.trim().isEmpty()) {
            throw new IllegalArgumentException("제목은 필수입니다.");
        }

        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("내용은 필수입니다.");
        }

        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 사용자입니다."));

        Post post = new Post(title, content, user);

        Post savedPost = postRepository.save(post);

        return new PostResponse(savedPost);
    }

    @Transactional
    public PostResponse updatePost(int id, String authorizationHeader, PostRequest request) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        String title = request.getTitle();
        String content = request.getContent();

        if (title == null || title.trim().isEmpty()) {
            throw new IllegalArgumentException("제목은 필수입니다.");
        }

        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("내용은 필수입니다.");
        }

        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        if (!post.getUser().getId().equals(userId)) {
            throw new ForbiddenException("작성자만 수정할 수 있습니다.");
        }

        post.setTitle(title);
        post.setContent(content);

        return new PostResponse(post);
    }

    @Transactional
    public void deletePost(int id, String authorizationHeader) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        if (!post.getUser().getId().equals(userId)) {
            throw new ForbiddenException("작성자만 삭제할 수 있습니다.");
        }

        postRepository.delete(post);
    }

    @Transactional(readOnly = true)
    public ArrayList<PostResponse> searchPosts(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            throw new IllegalArgumentException("검색어는 필수입니다.");
        }

        ArrayList<PostResponse> responses = new ArrayList<>();

        for (Post post : postRepository.findByTitleContaining(keyword)) {
            int likeCount = postLikeRepository.countByPostId(post.getId());
            responses.add(new PostResponse(post, likeCount));
        }

        return responses;
    }

    @Transactional(readOnly = true)
    public Page<PostResponse> getPostPage(int page, int size) {
        return postRepository
                .findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "id")))
                .map(post -> {
                    int likeCount = postLikeRepository.countByPostId(post.getId());
                    return new PostResponse(post, likeCount);
                });
    }

    @Transactional
    public PostResponse toggleLike(int postId, String authorizationHeader) {
        Integer userId = authService.getUserIdFromToken(authorizationHeader);

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 사용자입니다."));

        Optional<PostLike> existingLike =
                postLikeRepository.findByPostIdAndUserId(postId, userId);

        if (existingLike.isPresent()) {
            postLikeRepository.delete(existingLike.get());
        } else {
            PostLike postLike = new PostLike(post, user);
            postLikeRepository.save(postLike);
        }

        int likeCount = postLikeRepository.countByPostId(postId);

        return new PostResponse(post, likeCount);
    }

    @Transactional
    public PostResponse increaseViewCount(int id) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new PostNotFoundException("게시글을 찾을 수 없습니다."));

        post.increaseViewCount();

        int likeCount = postLikeRepository.countByPostId(post.getId());

        return new PostResponse(post, likeCount);
    }
}