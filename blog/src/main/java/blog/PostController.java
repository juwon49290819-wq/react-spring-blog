package blog;

import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;

import java.util.ArrayList;

@RestController
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @GetMapping("/hello")
    public String hello() {
        return "안녕 Spring Boot";
    }

    @GetMapping("/posts")
    public ArrayList<PostResponse> getPosts() {
        return postService.getPosts();
    }

    @GetMapping("/posts/{id}")
    public PostResponse getPost(@PathVariable int id) {
        return postService.getPost(id);
    }

    @PostMapping("/posts")
    public PostResponse createPost(
            @RequestHeader("Authorization") String authorizationHeader,
            @RequestBody PostRequest request
    ) {
        return postService.createPost(authorizationHeader, request);
    }

    @PutMapping("/posts/{id}")
    public PostResponse updatePost(
            @PathVariable int id,
            @RequestHeader("Authorization") String authorizationHeader,
            @RequestBody PostRequest request
    ) {
        return postService.updatePost(id, authorizationHeader, request);
    }

    @GetMapping("/posts/search")
    public ArrayList<PostResponse> searchPosts(@RequestParam String keyword) {
        return postService.searchPosts(keyword);
    }

    @DeleteMapping("/posts/{id}")
    public void deletePost(
            @PathVariable int id,
            @RequestHeader("Authorization") String authorizationHeader
    ) {
        postService.deletePost(id, authorizationHeader);
    }

    @GetMapping("/error-test")
    public String errorTest() {
        throw new RuntimeException("테스트 서버 에러");
    }

    @GetMapping("/posts/page")
    public Page<PostResponse> getPostPage(@RequestParam int page, @RequestParam int size) {
        return postService.getPostPage(page, size);
    }

    @PostMapping("/posts/{id}/like")
    public PostResponse toggleLike(
            @PathVariable int id,
            @RequestHeader("Authorization") String authorizationHeader
    ) {
        return postService.toggleLike(id, authorizationHeader);
    }

    @PostMapping("/posts/{id}/view")
    public PostResponse increaseViewCount(@PathVariable int id) {
        return postService.increaseViewCount(id);
    }
}