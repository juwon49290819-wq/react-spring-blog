package blog;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PostLikeRepository extends JpaRepository<PostLike, Integer> {

    Optional<PostLike> findByPostIdAndUserId(Integer postId, Integer userId);

    int countByPostId(Integer postId);
}