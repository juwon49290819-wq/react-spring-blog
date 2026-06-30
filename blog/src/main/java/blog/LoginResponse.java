package blog;

public class LoginResponse {

    private String token;
    private Integer userId;
    private String email;
    private String name;

    public LoginResponse(String token, User user) {
        this.token = token;
        this.userId = user.getId();
        this.email = user.getEmail();
        this.name = user.getName();
    }

    public String getToken() {
        return token;
    }

    public Integer getUserId() {
        return userId;
    }

    public String getEmail() {
        return email;
    }

    public String getName() {
        return name;
    }
}