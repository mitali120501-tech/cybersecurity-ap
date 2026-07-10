INDICATORS = [
    "' or '1'='1",
    '" or "1"="1',
    "' or 1=1",
    '" or 1=1',
    "' or true",
    '" or true',
    "--",
    "/*",
    "union select",
    "union all select",
    "; drop",
    "; exec",
    "; insert",
    "; delete",
    "xp_cmdshell",
    "sleep("
]

def solve(params: list[str]) -> list[str]:
    """
    Detects parameters containing SQL injection patterns.
    
    Args:
        params: List of input strings.
        
    Returns:
        De-duplicated, sorted list of parameters containing SQLi patterns.
    """
    flagged = set()
    for param in params:
        param_lower = param.lower()
        if any(ind in param_lower for ind in INDICATORS):
            flagged.add(param)
    return sorted(list(flagged))
