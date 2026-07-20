package brex.interview.rest;

import brex.interview.converter.MessageConverter;
import brex.interview.dto.MessageDTO;
import brex.interview.service.MessageService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageRestController {

    private final MessageService messageService;

    public MessageRestController(MessageService messageService) {
        this.messageService = messageService;
    }

    @GetMapping("/latest")
    public List<MessageDTO> getLatestMessages(@RequestParam(defaultValue = "10") int limit) {
        return messageService.getLatestMessages(limit).stream()
                .map(MessageConverter::toDTO)
                .toList();
    }

    @PostMapping
    public MessageDTO createMessage() {
        return MessageConverter.toDTO(messageService.createMessage());
    }
}
