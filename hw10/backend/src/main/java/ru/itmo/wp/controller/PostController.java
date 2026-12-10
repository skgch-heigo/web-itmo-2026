package ru.itmo.wp.controller;

import org.apache.tomcat.websocket.AuthenticationException;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.exception.ValidationException;
import ru.itmo.wp.form.PostCredentials;
import ru.itmo.wp.form.UserCredentials;
import ru.itmo.wp.service.JwtService;
import ru.itmo.wp.service.PostService;
import ru.itmo.wp.service.UserService;

import javax.servlet.http.HttpSession;
import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api")
public class PostController {

    private final PostService postService;
    private final UserService userService;
    private final JwtService jwtService;

    public PostController(PostService postService, UserService userService,  JwtService jwtService) {
        this.postService = postService;
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @GetMapping("/posts")
    public List<Post> getAllPosts() {
        return postService.findAll();
    }

    @GetMapping("/posts/{id}")
    public Post getAllPosts(@PathVariable Long id) {
        return postService.findById(id);
    }

    @PostMapping("/posts")
    public void writePostPost(@RequestBody @Valid PostCredentials postCredentials, BindingResult bindingResult,
                              @RequestHeader(value = "Authorization") String jwtString) throws AuthenticationException {
        if (bindingResult.hasErrors()){
            throw new ValidationException(bindingResult);
        }
        if (! jwtString.startsWith("Bearer ")) {
            throw new AuthenticationException("Authorization required");
        }
        String jwt = jwtString.substring("Bearer ".length());
        User user = jwtService.find(jwt);
        if (user == null) {
            throw new AuthenticationException("Authorization required");
        }
        userService.writePost(user, postCredentials);
    }
}
