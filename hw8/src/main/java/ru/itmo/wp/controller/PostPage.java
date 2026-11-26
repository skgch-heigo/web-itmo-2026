package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import ru.itmo.wp.domain.Comment;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.Role;
import ru.itmo.wp.security.AnyRole;
import ru.itmo.wp.security.Guest;
import ru.itmo.wp.service.PostService;
import ru.itmo.wp.service.UserService;

import javax.servlet.http.HttpSession;
import javax.validation.Valid;

@Controller
public class PostPage extends Page {
    private final PostService postService;

    public PostPage(PostService postService) {
        this.postService = postService;
    }

    @Guest
    @GetMapping("/post/{id}")
    public String postGet(Model model, @PathVariable String id) {
        Long idL;
        try {
            idL = Long.parseLong(id);
        } catch (NumberFormatException e) {
            idL = null;
        }
        model.addAttribute("targetPost", postService.findById(idL));
        model.addAttribute("comment", new Comment());
        return "PostPage";
    }


    @PostMapping("/post/{id}")
    public String postPost(@Valid @ModelAttribute("comment") Comment comment,
                                BindingResult bindingResult,
                                HttpSession httpSession,
                                @PathVariable Long id, Model model) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("targetPost", postService.findById(id));
            return "PostPage";
        }

        postService.writeComment(getUser(httpSession), id, comment);
        putMessage(httpSession, "You published a new comment");

        return "redirect:/post/" + id;
    }
}
