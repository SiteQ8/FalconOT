"""Writes an nmap command for somebody to read, approve and run by hand."""


def build_cmd(targets, top_ports=100, host_timeout_ms=60000, delay_ms=150, safe=True) -> list:
    """The command as a list of words. Check the targets against the allow list first.

    The safe plan finishes every connection instead of leaving it half open, sends one at a
    time with a pause between them, and asks no service for its version.
    """
    cmd = ["nmap", "-n", "-Pn"]
    if safe:
        # nmap drops a host that takes longer than its timeout, so the pauses have to fit in it
        host_timeout_ms = max(host_timeout_ms, 3 * top_ports * delay_ms)
        cmd += ["-sT", "--max-parallelism", "1", "--max-retries", "1", "--scan-delay", f"{delay_ms}ms"]
    else:
        cmd += ["-sS", "-sV"]
    return cmd + ["--top-ports", str(top_ports), "--host-timeout", f"{host_timeout_ms}ms", *targets]


def least_seconds(hosts: int, top_ports: int, delay_ms: int) -> int:
    """How long the safe plan takes when every port answers at once."""
    return round(hosts * top_ports * delay_ms / 1000)
