
class DynamicVariable:
    """
    Dynamic variable
    """
    def __init__(self, variable):
        self.name = variable
        self.id = f'__dynamic_variable__{self.name}'

    def __repr__(self) -> str:
        return self.name
    
    def __str__(self) -> str:
        return self.name

    
def convert_domain_str_to_domain(domain):
    """
    Convert a domain string to a domain list
    """
    pattern_general = r"(?<!['\"])\b\w+(\.\w+)*\b(?!['\"])"
    eval_context = {}
    new_domain = ''
    offset = 0
    
    for match in re.finditer(pattern_general, domain):
        dynamic_variable = DynamicVariable(match.group())
        var_id = dynamic_variable.id
        # Append unprocessed portion and variable replacement
        new_domain += domain[offset:match.start()] + var_id
        eval_context[var_id] = dynamic_variable
        offset = match.end()
    
    # Append remaining portion
    new_domain += domain[offset:] if offset < len(domain) else ''
    
    return eval(new_domain, eval_context) if new_domain else []
