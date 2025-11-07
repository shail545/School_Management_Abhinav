package com.School.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    @GetMapping("/info")
    public String studentInfo() {
        return "Welcome Student 📚";
    }
}
 