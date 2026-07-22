package brex.interview.dto;

import java.util.Map;

public class LogosDto {
    private LogoDto normal;
    private LogoDto white;
    private LogoDto circle;

    public LogosDto() {}

    public LogosDto(LogoDto normal, LogoDto white, LogoDto circle) {
        this.normal = normal;
        this.white = white;
        this.circle = circle;
    }

    public LogoDto getNormal() {
        return normal;
    }

    public void setNormal(LogoDto normal) {
        this.normal = normal;
    }

    public LogoDto getWhite() {
        return white;
    }

    public void setWhite(LogoDto white) {
        this.white = white;
    }

    public LogoDto getCircle() {
        return circle;
    }

    public void setCircle(LogoDto circle) {
        this.circle = circle;
    }
}
