def analyze_text(text):
    skills = []

    # Simple keyword matching
    if "java" in text.lower():
        skills.append("Java")
    if "python" in text.lower():
        skills.append("Python")
    if "react" in text.lower():
        skills.append("React")
    if "sql" in text.lower():
        skills.append("SQL")

    missing = []
    if "docker" not in text.lower():
        missing.append("Docker")
    if "aws" not in text.lower():
        missing.append("AWS")

    result = f"""
Technical Skills:
{', '.join(skills) if skills else 'Not Found'}

Missing Skills:
{', '.join(missing)}

Suggestions:
- Add more real-time projects
- Improve resume formatting
- Include measurable achievements

Score: {70 + len(skills)*5}/100
"""

    return result