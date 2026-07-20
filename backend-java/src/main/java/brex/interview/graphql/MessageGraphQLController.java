package brex.interview.graphql;

import brex.interview.converter.MessageConverter;
import brex.interview.dto.MessageDTO;
import brex.interview.service.MessageService;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
public class MessageGraphQLController {

    private final MessageService messageService;

    public MessageGraphQLController(MessageService messageService) {
        this.messageService = messageService;
    }

    @QueryMapping
    public List<MessageDTO> latestMessages(@Argument Integer limit) {
        return messageService.getLatestMessages(limit != null ? limit : 10).stream()
                .map(MessageConverter::toDTO)
                .toList();
    }

    @MutationMapping
    public MessageDTO createMessage() {
        return MessageConverter.toDTO(messageService.createMessage());
    }
}
