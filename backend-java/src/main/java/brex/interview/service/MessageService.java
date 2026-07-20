package brex.interview.service;

import brex.interview.model.Message;
import brex.interview.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public List<Message> getLatestMessages(int limit) {
        return messageRepository.findLatestMessages(limit);
    }

    public Message createMessage() {
        Message message = new Message(UUID.randomUUID(), "Hello World", LocalDateTime.now());
        return messageRepository.save(message);
    }
}
